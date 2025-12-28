package com.farmxchain.controller;

import com.farmxchain.model.User;
import com.farmxchain.repository.UserRepository;
import com.farmxchain.security.JwtUtil;
import com.farmxchain.service.DashboardService;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    private final DashboardService dashboardService;
    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;

    public DashboardController(DashboardService dashboardService,
                               UserRepository userRepository,
                               JwtUtil jwtUtil) {
        this.dashboardService = dashboardService;
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
    }

    // ==============================
    // 👨‍🌾 FARMER DASHBOARD STATS
    // ==============================
    @GetMapping("/farmer/stats")
    public Map<String, Object> getFarmerStats(
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.replace("Bearer ", "");
        String email = jwtUtil.extractUsername(token);

        User farmer = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Farmer not found"));

        return dashboardService.getFarmerDashboardStats(farmer.getId());
    }
}
