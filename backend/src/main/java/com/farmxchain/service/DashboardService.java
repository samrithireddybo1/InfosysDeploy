package com.farmxchain.service;

import com.farmxchain.repository.OrderRepository;
import com.farmxchain.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class DashboardService {

    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;

    public DashboardService(ProductRepository productRepository,
                            OrderRepository orderRepository) {
        this.productRepository = productRepository;
        this.orderRepository = orderRepository;
    }

    public Map<String, Object> getFarmerDashboardStats(Long farmerId) {

        long activeCrops = productRepository.countByFarmerId(farmerId);
        long totalOrders = orderRepository.countByFarmerId(farmerId);
        double totalSales = orderRepository.sumTotalSalesByFarmer(farmerId);

        Map<String, Object> stats = new HashMap<>();
        stats.put("activeCrops", activeCrops);
        stats.put("totalOrders", totalOrders);
        stats.put("totalSales", totalSales);

        return stats;
    }
}
