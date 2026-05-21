package com.ecommerce.controller;

import com.ecommerce.model.*;
import com.ecommerce.payload.response.MessageResponse;
import com.ecommerce.repository.CartItemRepository;
import com.ecommerce.repository.OrderItemRepository;
import com.ecommerce.repository.OrderRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.security.services.UserDetailsImpl;
import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.PaymentIntent;
import com.stripe.param.PaymentIntentCreateParams;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import javax.annotation.PostConstruct;
import javax.validation.Valid;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api")
public class OrderController {
    @Autowired
    OrderRepository orderRepository;

    @Autowired
    OrderItemRepository orderItemRepository;

    @Autowired
    CartItemRepository cartItemRepository;

    @Autowired
    ProductRepository productRepository;

    @Autowired
    UserRepository userRepository;

    @Value("${stripe.api.key}")
    private String stripeApiKey;

    @PostConstruct
    public void init() {
        Stripe.apiKey = stripeApiKey;
    }

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getUserOrders() {
        try {
            User user = getCurrentUser();
            List<Order> orders = orderRepository.findByUserOrderByCreatedAtDesc(user);
            return new ResponseEntity<>(orders, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/orders/{id}")
    public ResponseEntity<?> getOrderById(@PathVariable("id") long id) {
        try {
            User user = getCurrentUser();
            Order order = orderRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Order not found"));

            // Check if the order belongs to the current user or if the user is an admin
            if (!order.getUser().getId().equals(user.getId()) && user.getRole() != User.ERole.ROLE_ADMIN) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(new MessageResponse("You don't have permission to view this order"));
            }

            return new ResponseEntity<>(order, HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("Error retrieving order: " + e.getMessage()));
        }
    }

    @PostMapping("/checkout")
    public ResponseEntity<?> checkout(@Valid @RequestBody Map<String, Object> payload) {
        try {
            User user = getCurrentUser();
            List<CartItem> cartItems = cartItemRepository.findByUser(user);

            if (cartItems.isEmpty()) {
                return ResponseEntity.badRequest().body(new MessageResponse("Cart is empty"));
            }

            // Calculate total
            BigDecimal total = BigDecimal.ZERO;
            for (CartItem item : cartItems) {
                total = total.add(item.getProduct().getPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
            }

            // Create Stripe Payment Intent
            PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
                    .setCurrency("usd")
                    .setAmount(total.multiply(BigDecimal.valueOf(100)).longValue()) // Convert to cents
                    .setDescription("Order from " + user.getEmail())
                    .build();

            PaymentIntent paymentIntent = PaymentIntent.create(params);

            // Create Order
            Order order = new Order();
            order.setUser(user);
            order.setStatus(Order.OrderStatus.PENDING);
            order.setCreatedAt(LocalDateTime.now());
            order.setTotal(total);
            order.setPaymentId(paymentIntent.getId());
            order.setPaymentMethod("card");

            // Set shipping information
            order.setShippingAddress((String) payload.get("address"));
            order.setShippingCity((String) payload.get("city"));
            order.setShippingState((String) payload.get("state"));
            order.setShippingZip((String) payload.get("zip"));
            order.setShippingCountry((String) payload.get("country"));

            Order savedOrder = orderRepository.save(order);

            // Create Order Items and update product stock
            for (CartItem cartItem : cartItems) {
                Product product = cartItem.getProduct();
                int quantity = cartItem.getQuantity();

                // Check if enough stock is available
                if (product.getStock() < quantity) {
                    orderRepository.delete(savedOrder);
                    return ResponseEntity.badRequest()
                            .body(new MessageResponse("Not enough stock for product: " + product.getTitle()));
                }

                // Update product stock
                product.setStock(product.getStock() - quantity);
                productRepository.save(product);

                // Create order item
                OrderItem orderItem = new OrderItem();
                orderItem.setOrder(savedOrder);
                orderItem.setProduct(product);
                orderItem.setQuantity(quantity);
                orderItem.setPrice(product.getPrice());
                orderItemRepository.save(orderItem);
            }

            // Clear cart
            cartItemRepository.deleteAll(cartItems);

            // Return payment intent client secret and order ID
            Map<String, Object> response = new HashMap<>();
            response.put("clientSecret", paymentIntent.getClientSecret());
            response.put("orderId", savedOrder.getId());
            response.put("amount", total);

            return ResponseEntity.ok(response);
        } catch (StripeException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("Payment processing error: " + e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("Error creating order: " + e.getMessage()));
        }
    }

    @GetMapping("/admin/orders")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Order>> getAllOrders() {
        try {
            List<Order> orders = orderRepository.findByOrderByCreatedAtDesc();
            return new ResponseEntity<>(orders, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping("/admin/orders/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateOrderStatus(@PathVariable("id") long id, @RequestBody Map<String, String> payload) {
        try {
            String status = payload.get("status");
            if (status == null) {
                return ResponseEntity.badRequest().body(new MessageResponse("Status is required"));
            }

            Order order = orderRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Order not found"));

            try {
                Order.OrderStatus orderStatus = Order.OrderStatus.valueOf(status.toUpperCase());
                order.setStatus(orderStatus);
                orderRepository.save(order);
                return ResponseEntity.ok(order);
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest()
                        .body(new MessageResponse("Invalid status value. Valid values are: PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED"));
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("Error updating order status: " + e.getMessage()));
        }
    }
}