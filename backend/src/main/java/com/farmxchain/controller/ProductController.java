package com.farmxchain.controller;

import com.farmxchain.model.Product;
import com.farmxchain.model.User;
import com.farmxchain.repository.UserRepository;
import com.farmxchain.security.JwtUtil;
import com.farmxchain.service.ImageUploadService;
import com.farmxchain.service.ProductService;
import jakarta.annotation.PostConstruct;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {

    @Autowired
    private ProductService productService;

    @Autowired
    private ImageUploadService imageUploadService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    // ✅ GET: Logged-in farmer products
//    @GetMapping("/my")
//    public List<Product> getMyProducts(
//            @RequestHeader( value="Authorization" , required=false) String authHeader
//    ) {
//        System.out.println("AUTH HEADER = " + authHeader);
//
//        if (!authHeader.startsWith("Bearer ")) {
//            throw new RuntimeException("Invalid Authorization header");
//        }
//
//        String token = authHeader.substring(7);
//        System.out.println("TOKEN = " + token);
//
//        String email = jwtUtil.extractUsername(token);
//        System.out.println("EMAIL = " + email);
//
//        User farmer = userRepository.findByEmail(email)
//                .orElseThrow(() -> new RuntimeException("Farmer not found"));
//
//        return productService.getProductsByFarmer(farmer.getId());
//    }
    @GetMapping("/my")
    public List<Product> getMyProducts() {
        return productService.getAllProducts(); // TEMP
    }
    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }
    
    // ✅ POST: Add product (multiple images)
    @PostConstruct
    public void init() {
    	System.out.println("✅ ProductController loaded");
    }
 // ✅ Add these inside the ProductController class

 // 1. DELETE: Remove a product
 @DeleteMapping("/{id}")
 public ResponseEntity<String> deleteProduct(@PathVariable Long id) {
     productService.deleteProduct(id); // Ensure this method is in your ProductService
     return ResponseEntity.ok("Product deleted successfully");
 }

 // 2. PUT: Update an existing product
 @PutMapping("/{id}")
 public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody Product productDetails) {
     Product existingProduct = productService.getProductById(id);
     
     // Update only the fields that can change
     existingProduct.setName(productDetails.getName());
     existingProduct.setPrice(productDetails.getPrice());
     existingProduct.setQuantity(productDetails.getQuantity());
     existingProduct.setType(productDetails.getType());
     existingProduct.setDiscount(productDetails.getDiscount());
     
     return ResponseEntity.ok(productService.addProduct(existingProduct));
 }
    @PostMapping("/add")
    public ResponseEntity<Product> addProduct(
            @RequestParam("images") MultipartFile[] images,
            @RequestParam("name") String name,
            @RequestParam("type") String type,
            @RequestParam("harvestDate") String harvestDate,
            @RequestParam("quantity") int quantity,
            @RequestParam("price") double price,
            @RequestParam("discount") double discount,
            @RequestParam("sellTo") String sellTo,
            @RequestHeader("Authorization") String authHeader
    ) throws IOException {

        String token = authHeader.replace("Bearer ", "");
        String email = jwtUtil.extractUsername(token);

        User farmer = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Farmer not found"));

        List<String> imageUrls = imageUploadService.uploadMultiple(images);


        Product product = new Product();
        product.setName(name);
        product.setType(type);
        product.setHarvestDate(harvestDate);
        product.setQuantity(quantity);
        product.setPrice(price);
        product.setDiscount(discount);
        product.setSellTo(sellTo);
        product.setImageUrls(imageUrls);
        product.setFarmerId(farmer.getId());

        return ResponseEntity.ok(productService.addProduct(product));
    }
}
