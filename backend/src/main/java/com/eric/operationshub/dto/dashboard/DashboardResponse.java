package com.eric.operationshub.dto.dashboard;

import com.eric.operationshub.dto.order.OrderResponse;
import com.eric.operationshub.dto.product.ProductResponse;
import java.util.List;

public record DashboardResponse(
        long supplierCount,
        long productCount,
        long orderCount,
        long lowStockProductCount,
        List<ProductResponse> lowStockProducts,
        List<OrderResponse> recentOrders
) {}
