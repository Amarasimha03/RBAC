package com.example.Rbac.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.Rbac.model.AppUser;

public interface UserRepository extends JpaRepository<AppUser,Long>{
    Optional<AppUser> findByEmail(String email);
}