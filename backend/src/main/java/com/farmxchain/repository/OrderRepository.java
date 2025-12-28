package com.farmxchain.repository;

import com.farmxchain.model.Order;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    // 👨‍🌾 Farmer → see all orders for his products
    List<Order> findByFarmerId(Long farmerId);

    // 👤 Customer → see his orders
    List<Order> findByCustomerId(Long customerId);
    long countByFarmerId(Long farmerId);
    
    @Query("SELECT COALESCE(SUM(o.totalPrice), 0) FROM Order o WHERE o.farmerId = :farmerId")
    Double sumTotalSalesByFarmer(@Param("farmerId") Long farmerId);

}
