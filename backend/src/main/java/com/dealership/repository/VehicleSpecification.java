package com.dealership.repository;

import com.dealership.model.Category;
import com.dealership.model.Vehicle;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;

public class VehicleSpecification {

    public static Specification<Vehicle> filterBy(String make, String model, Category category, BigDecimal minPrice, BigDecimal maxPrice) {
        return (root, query, criteriaBuilder) -> {
            var predicates = criteriaBuilder.conjunction();

            if (make != null && !make.isEmpty()) {
                predicates = criteriaBuilder.and(predicates, criteriaBuilder.equal(criteriaBuilder.lower(root.get("make")), make.toLowerCase()));
            }

            if (model != null && !model.isEmpty()) {
                predicates = criteriaBuilder.and(predicates, criteriaBuilder.equal(criteriaBuilder.lower(root.get("model")), model.toLowerCase()));
            }

            if (category != null) {
                predicates = criteriaBuilder.and(predicates, criteriaBuilder.equal(root.get("category"), category));
            }

            if (minPrice != null) {
                predicates = criteriaBuilder.and(predicates, criteriaBuilder.greaterThanOrEqualTo(root.get("price"), minPrice));
            }

            if (maxPrice != null) {
                predicates = criteriaBuilder.and(predicates, criteriaBuilder.lessThanOrEqualTo(root.get("price"), maxPrice));
            }

            return predicates;
        };
    }
}
