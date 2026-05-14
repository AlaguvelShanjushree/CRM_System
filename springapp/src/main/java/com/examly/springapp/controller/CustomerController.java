package com.examly.springapp.controller;

import com.examly.springapp.model.Customer;
import com.examly.springapp.model.Interaction;
import com.examly.springapp.repository.CustomerRepository;
import com.examly.springapp.service.CustomerService;
import com.examly.springapp.service.InteractionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    @Autowired
    private CustomerRepository customerRepository;
    private  CustomerService customerService;
    @Autowired
    private InteractionService interactionService;

    // Constructor injection ensures the service is never null
    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }
    
    // CREATE (Only ADMIN & SALE_REP)
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','SALE_REP')")
    public ResponseEntity<Customer> createCustomer(@RequestBody Customer customer) {
        customer.setRegistrationDate(LocalDate.now());
        return ResponseEntity.ok(customerRepository.save(customer));
    }

    // READ ALL (All roles: ADMIN, SALE_REP, ANALYST)
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','SALE_REP','ANALYST')")
    public ResponseEntity<List<Customer>> getAllCustomers() {
        return ResponseEntity.ok(customerRepository.findAll());
    }

    // READ ONE (All roles)
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SALE_REP','ANALYST')")
    public ResponseEntity<Customer> getCustomerById(@PathVariable Long id) {
        return customerRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Get all interactions for a specific customer
    @GetMapping("/{customerId}/interactions")
    @PreAuthorize("hasAnyRole('ADMIN','SALE_REP','ANALYST')")
    public ResponseEntity<List<Interaction>> getInteractionsByCustomer(@PathVariable Long customerId) {
        List<Interaction> interactions = interactionService.getInteractionsByCustomerId(customerId);
        return ResponseEntity.ok(interactions);
    }

    // UPDATE (Only ADMIN & SALE_REP)
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SALE_REP')")
    public ResponseEntity<Customer> updateCustomer(@PathVariable Long id, @RequestBody Customer customer) {
        return customerRepository.findById(id)
                .map(existing -> {
                    existing.setFirstName(customer.getFirstName());
                    existing.setLastName(customer.getLastName());
                    existing.setEmail(customer.getEmail());
                    existing.setPhoneNumber(customer.getPhoneNumber());
                    existing.setCustomerType(customer.getCustomerType());
                    return ResponseEntity.ok(customerRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE (Only ADMIN)
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteCustomer(@PathVariable Long id) {
        if (!customerRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        customerRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // SEARCH by keyword (first name or last name)
    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN','SALE_REP','ANALYST')")
    public ResponseEntity<List<Customer>> searchCustomers(@RequestParam String keyword) {
        List<Customer> customers = customerService.searchCustomers(keyword);
        return ResponseEntity.ok(customers);
    }

    // SEARCH by email
    @GetMapping("/searchByEmail")
    @PreAuthorize("hasAnyRole('ADMIN','SALE_REP','ANALYST')")
    public ResponseEntity<List<Customer>> searchByEmail(@RequestParam String email) {
        List<Customer> customers = customerService.searchByEmail(email);
        return ResponseEntity.ok(customers);
    }    
}
