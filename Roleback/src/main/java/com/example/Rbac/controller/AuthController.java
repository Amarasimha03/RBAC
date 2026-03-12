package com.example.Rbac.controller;

import org.springframework.beans.factory.annotation.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.example.Rbac.model.AppUser;
import com.example.Rbac.repository.UserRepository;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    UserRepository userRepo;

    @Autowired
    PasswordEncoder encoder;

    @PostMapping("/register-admin")
    public AppUser registerAdmin(@RequestBody AppUser user){
        user.setPassword(encoder.encode(user.getPassword()));
        user.setRole("ADMIN");
        return userRepo.save(user);
    }

    @PostMapping("/register-user")
    public AppUser registerUser(@RequestBody AppUser user){
        user.setPassword(encoder.encode(user.getPassword()));
        user.setRole("USER");
        return userRepo.save(user);
    }

    @PostMapping("/login-admin")
    public String loginAdmin(){
        return "Admin Login successful";
    }

    @PostMapping("/login-user")
    public String loginUser(){
        return "User Login successful";
    }

    @PostMapping("/login")
    public String login(){
        return "Login successful";
    }
}
