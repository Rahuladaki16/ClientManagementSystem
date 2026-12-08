
package com.example.clientmanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.clientmanagement.entity.Client;

public interface ClientRepository extends JpaRepository<Client, Long> {

    boolean existsByEmail(String email);

    boolean existsByEmailAndIdNot(String email, Long id);

}
