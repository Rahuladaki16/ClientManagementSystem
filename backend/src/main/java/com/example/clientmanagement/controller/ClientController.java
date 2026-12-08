
package com.example.clientmanagement.controller;

import com.example.clientmanagement.entity.Client;
import com.example.clientmanagement.service.ClientService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.Optional;
import java.util.Map;

@RestController
@RequestMapping("/api/clients")
@CrossOrigin(origins = "*")
public class ClientController {

    private final ClientService clientService;

    public ClientController(ClientService clientService) {
        this.clientService = clientService;
    }

    @GetMapping
    public List<Client> getAllClients() {
        return clientService.getAllClients();
    }

    @GetMapping("/{id}")
    public Optional<Client> getClientById(@PathVariable Long id) {
        return clientService.getClientById(id);
    }

    // Add new client
    @PostMapping
    public ResponseEntity<?> createClient(@RequestBody Client client) {
        try {
            Client savedClient = clientService.saveClient(client);
            return ResponseEntity.ok(savedClient);

        } catch (RuntimeException error) {
            return ResponseEntity
                    .badRequest()
                    .body(Map.of("message", error.getMessage()));
        }
    }

    // Update client
    @PutMapping("/{id}")
    public ResponseEntity<?> updateClient(
            @PathVariable Long id,
            @RequestBody Client client) {
        try {
            client.setId(id);
            Client updatedClient = clientService.saveClient(client);
            return ResponseEntity.ok(updatedClient);

        } catch (RuntimeException error) {
            return ResponseEntity
                    .badRequest()
                    .body(Map.of("message", error.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public String deleteClient(@PathVariable Long id) {
        clientService.deleteClient(id);
        return "Client deleted successfully!";
    }
}
