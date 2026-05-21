package com.ecommerce.controller;

import com.ecommerce.model.CartItem;
import com.ecommerce.model.Product;
import com.ecommerce.model.User;
import com.ecommerce.payload.response.MessageResponse;
import com.ecommerce.repository.CartItemRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.security.services.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/cart")
public class CartController {
    @Autowired
    CartItemRepository cartItemRepository;

    @Autowired
    ProductRepository productRepository;

    @Autowired
    UserRepository userRepository;

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public ResponseEntity<List<CartItem>> getCartItems() {
        try {
            User user = getCurrentUser();
            List<CartItem> cartItems = cartItemRepository.findByUser(user);
            return new ResponseEntity<>(cartItems, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PostMapping
    public ResponseEntity<?> addToCart(@Valid @RequestBody Map<String, Object> payload) {
        try {
            Long productId = Long.parseLong(payload.get("productId").toString());
            Integer quantity = Integer.parseInt(payload.get("quantity").toString());

            if (quantity <= 0) {
                return ResponseEntity.badRequest().body(new MessageResponse("Quantity must be greater than 0"));
            }

            User user = getCurrentUser();
            Product product = productRepository.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            if (product.getStock() < quantity) {
                return ResponseEntity.badRequest().body(new MessageResponse("Not enough stock available"));
            }

            Optional<CartItem> existingCartItem = cartItemRepository.findByUserAndProduct(user, product);

            if (existingCartItem.isPresent()) {
                CartItem cartItem = existingCartItem.get();
                cartItem.setQuantity(cartItem.getQuantity() + quantity);
                cartItemRepository.save(cartItem);
                return ResponseEntity.ok(cartItem);
            } else {
                CartItem cartItem = new CartItem();
                cartItem.setUser(user);
                cartItem.setProduct(product);
                cartItem.setQuantity(quantity);
                cartItemRepository.save(cartItem);
                return ResponseEntity.status(HttpStatus.CREATED).body(cartItem);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("Error adding item to cart: " + e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateCartItem(@PathVariable("id") long id, @Valid @RequestBody Map<String, Object> payload) {
        try {
            Integer quantity = Integer.parseInt(payload.get("quantity").toString());

            if (quantity <= 0) {
                return ResponseEntity.badRequest().body(new MessageResponse("Quantity must be greater than 0"));
            }

            User user = getCurrentUser();
            CartItem cartItem = cartItemRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Cart item not found"));

            // Ensure the cart item belongs to the current user
            if (!cartItem.getUser().getId().equals(user.getId())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(new MessageResponse("You don't have permission to update this cart item"));
            }

            Product product = cartItem.getProduct();
            if (product.getStock() < quantity) {
                return ResponseEntity.badRequest().body(new MessageResponse("Not enough stock available"));
            }

            cartItem.setQuantity(quantity);
            cartItemRepository.save(cartItem);
            return ResponseEntity.ok(cartItem);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("Error updating cart item: " + e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> removeCartItem(@PathVariable("id") long id) {
        try {
            User user = getCurrentUser();
            CartItem cartItem = cartItemRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Cart item not found"));

            // Ensure the cart item belongs to the current user
            if (!cartItem.getUser().getId().equals(user.getId())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(new MessageResponse("You don't have permission to delete this cart item"));
            }

            cartItemRepository.deleteById(id);
            return ResponseEntity.ok(new MessageResponse("Cart item removed successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("Error removing cart item: " + e.getMessage()));
        }
    }

    @DeleteMapping
    public ResponseEntity<?> clearCart() {
        try {
            User user = getCurrentUser();
            List<CartItem> cartItems = cartItemRepository.findByUser(user);
            cartItemRepository.deleteAll(cartItems);
            return ResponseEntity.ok(new MessageResponse("Cart cleared successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("Error clearing cart: " + e.getMessage()));
        }
    }

    @GetMapping("/total")
    public ResponseEntity<?> getCartTotal() {
        try {
            User user = getCurrentUser();
            List<CartItem> cartItems = cartItemRepository.findByUser(user);
            
            double total = cartItems.stream()
                    .mapToDouble(item -> item.getProduct().getPrice().doubleValue() * item.getQuantity())
                    .sum();
            
            Map<String, Object> response = new HashMap<>();
            response.put("total", total);
            response.put("itemCount", cartItems.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("Error calculating cart total: " + e.getMessage()));
        }
    }
}