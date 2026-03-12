package com.example.Rbac.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

import com.example.Rbac.model.AppUser;
import com.example.Rbac.repository.UserRepository;

@Service
public class UserService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        Optional<AppUser> user = userRepository.findByEmail(email);

        if (user.isEmpty()) {
            throw new UsernameNotFoundException("User not found with email: " + email);
        }

        AppUser u = user.get();

        return User.builder()
                .username(u.getEmail()) // Spring Security uses 'username' field to store the identifier (email in our case)
                .password(u.getPassword())
                .roles(u.getRole())
                .build();
    }
}