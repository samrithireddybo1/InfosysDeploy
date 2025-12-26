package com.farmxchain.repository;

import com.farmxchain.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    // 👨‍🌾 Farmer → see all orders for his products
    List<Order> findByFarmerId(Long farmerId);

    // 👤 Customer → see his orders
    List<Order> findByCustomerId(Long customerId);
}
