package com.farmxchain.controller;

import com.farmxchain.dto.OrderResponseDto;
import com.farmxchain.model.Order;
import com.farmxchain.model.Product;
import com.farmxchain.model.User;
import com.farmxchain.repository.OrderRepository;
import com.farmxchain.repository.ProductRepository;
import com.farmxchain.repository.UserRepository;
import com.farmxchain.security.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    // ==============================
    // 🧑 CUSTOMER → PLACE ORDER
    // ==============================
    @PostMapping("/create")
    public ResponseEntity<?> createOrder(
            @RequestBody Map<String, Object> payload,
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.replace("Bearer ", "");
        String email = jwtUtil.extractUsername(token);

        User customer = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Long productId = Long.valueOf(payload.get("productId").toString());
        int quantity = Integer.parseInt(payload.get("quantity").toString());

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // 🔴 STOCK CHECK
        if (quantity > product.getQuantity()) {
            return ResponseEntity.badRequest()
                    .body("Not enough stock available");
        }

        Order order = new Order();
        order.setProductId(product.getId());
        order.setProductName(product.getName());

        order.setFarmerId(product.getFarmerId());
        order.setCustomerId(customer.getId());
        order.setCustomerEmail(customer.getEmail());

        order.setQuantity(quantity);
        order.setPrice(product.getPrice());
        order.setTotalPrice(product.getPrice() * quantity);

        order.setStatus("PENDING");

        orderRepository.save(order);

        return ResponseEntity.ok(order);
    }

    // ==============================
    // 👨‍🌾 FARMER → VIEW ORDERS
    // ==============================
    @GetMapping("/farmer")
    public ResponseEntity<?> getFarmerOrders(
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.replace("Bearer ", "");
        String email = jwtUtil.extractUsername(token);

        User farmer = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Farmer not found"));

        List<Order> orders = orderRepository.findByFarmerId(farmer.getId());

        List<OrderResponseDto> response = orders.stream().map(order -> {
            OrderResponseDto dto = new OrderResponseDto();
            dto.setOrderId(order.getId());
            dto.setProductName(order.getProductName());
            dto.setQuantity(order.getQuantity());
            dto.setTotalPrice(order.getTotalPrice());
            dto.setStatus(order.getStatus());
            dto.setCreatedAt(order.getCreatedAt());
            dto.setCustomerEmail(order.getCustomerEmail());
            return dto;
        }).toList();

        return ResponseEntity.ok(response);
    }
 // 👤 CUSTOMER → VIEW HIS ORDERS
 // 👤 CUSTOMER → VIEW MY ORDERS
    @GetMapping("/customer")
    public List<Order> getCustomerOrders(
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.replace("Bearer ", "");
        String email = jwtUtil.extractUsername(token);

        User customer = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        return orderRepository.findByCustomerId(customer.getId());
    }


    // ==============================
    // 👨‍🌾 FARMER → UPDATE STATUS
    // ==============================
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateOrderStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body,
            @RequestHeader("Authorization") String authHeader
    ) {
        String newStatus = body.get("status");

        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        // 🔒 VALID STATUS FLOW
        String currentStatus = order.getStatus();

        if (currentStatus.equals("REJECTED") || currentStatus.equals("DELIVERED")) {
            return ResponseEntity.badRequest()
                    .body("Order already closed");
        }

        order.setStatus(newStatus);
        orderRepository.save(order);

        return ResponseEntity.ok(order);
    }
 // 👤 CUSTOMER → CANCEL ORDER
    @PutMapping("/{id}/cancel")
    public ResponseEntity<?> cancelOrder(
            @PathVariable Long id,
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.replace("Bearer ", "");
        String email = jwtUtil.extractUsername(token);

        User customer = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        // 🔐 Security check
        if (!order.getCustomerId().equals(customer.getId())) {
            return ResponseEntity.status(403).body("Not allowed");
        }

        // ❌ Only pending orders can be cancelled
        if (!order.getStatus().equals("PENDING")) {
            return ResponseEntity.badRequest().body("Order cannot be cancelled");
        }

        order.setStatus("CANCELLED");
        orderRepository.save(order);

        return ResponseEntity.ok(order);
    }
 // ✅ Ensure these methods exist to handle the Farmer's actions
    @PutMapping("/{orderId}/status")
    public ResponseEntity<OrderResponseDto> updateOrderStatus(
            @PathVariable Long orderId, 
            @RequestBody Map<String, String> statusUpdate,
            @RequestHeader("Authorization") String authHeader) {
        
        String newStatus = statusUpdate.get("status");
        // This should call a service method that updates the Order entity status
        OrderResponseDto updatedOrder = orderService.updateStatus(orderId, newStatus);
        
        return ResponseEntity.ok(updatedOrder);
    }

}
