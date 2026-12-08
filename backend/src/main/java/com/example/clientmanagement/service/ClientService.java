
package com.example.clientmanagement.service;

import com.example.clientmanagement.entity.Client;
import com.example.clientmanagement.repository.ClientRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ClientService {

    private final ClientRepository clientRepository;

    public ClientService(ClientRepository clientRepository) {
        this.clientRepository = clientRepository;
    }

    // Get all clients
    public List<Client> getAllClients() {
        return clientRepository.findAll();
    }

    // Get client by ID
    public Optional<Client> getClientById(Long id) {
        return clientRepository.findById(id);
    }

    // Save client with duplicate email validation
  
    // Save client with duplicate email validation
    public Client saveClient(Client client) {

        String email = client.getEmail().trim();

        if (client.getId() == null) {
            // New client
            if (clientRepository.existsByEmail(email)) {
                throw new RuntimeException(
                    "Email address already exists! Please use another email."
                );
            }
        } else {
            // Existing client
            if (clientRepository.existsByEmailAndIdNot(
                    email, client.getId())) {
                throw new RuntimeException(
                    "This email is already registered with another client."
                );
            }
        }

        client.setEmail(email);
        return clientRepository.save(client);
    }


    // Delete client
    public void deleteClient(Long id) {
        clientRepository.deleteById(id);
    }
}
