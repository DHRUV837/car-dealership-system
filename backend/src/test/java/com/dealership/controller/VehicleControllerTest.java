package com.dealership.controller;

import com.dealership.dto.VehicleDto;
import com.dealership.model.Category;
import com.dealership.security.CustomUserDetailsService;
import com.dealership.security.JwtAuthFilter;
import com.dealership.security.JwtUtil;
import com.dealership.security.SecurityConfig;
import com.dealership.service.VehicleService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.Collections;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(VehicleController.class)
@AutoConfigureMockMvc(addFilters = false)
@Import(SecurityConfig.class)// Ignore security for pure controller slice test
class VehicleControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private VehicleService vehicleService;

    @Autowired
    private ObjectMapper objectMapper;
    @MockBean
    private JwtUtil jwtUtil;

    @MockBean
    private JwtAuthFilter jwtAuthFilter;
    @MockBean
    private CustomUserDetailsService customUserDetailsService;

    @Test
    @WithMockUser(username = "admin", roles = "ADMIN")
    void createVehicle_ReturnsCreated() throws Exception {
        VehicleDto request = new VehicleDto();
        request.setMake("Ford");
        request.setModel("Mustang");
        request.setCategory(Category.COUPE);
        request.setPrice(new BigDecimal("35000"));
        request.setQuantity(2);

        VehicleDto response = new VehicleDto();
        response.setId(1L);
        response.setMake("Ford");

        when(vehicleService.createVehicle(any(VehicleDto.class))).thenReturn(response);

        mockMvc.perform(post("/api/vehicles")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1L))
                .andExpect(jsonPath("$.make").value("Ford"));
    }

    @Test
    void getAllVehicles_ReturnsPage() throws Exception {
        VehicleDto dto = new VehicleDto();
        dto.setId(1L);
        Page<VehicleDto> page = new PageImpl<>(Collections.singletonList(dto));

        when(vehicleService.getAllVehicles(any(Pageable.class))).thenReturn(page);

        mockMvc.perform(get("/api/vehicles"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].id").value(1L));
    }

    @Test
    void searchVehicles_ReturnsFilteredPage() throws Exception {
        VehicleDto dto = new VehicleDto();
        dto.setId(2L);
        dto.setMake("Toyota");
        Page<VehicleDto> page = new PageImpl<>(Collections.singletonList(dto));

        when(vehicleService.searchVehicles(eq("Toyota"), any(), any(), any(), any(), any(Pageable.class)))
                .thenReturn(page);

        mockMvc.perform(get("/api/vehicles/search")
                .param("make", "Toyota"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].id").value(2L))
                .andExpect(jsonPath("$.content[0].make").value("Toyota"));
    }
}

