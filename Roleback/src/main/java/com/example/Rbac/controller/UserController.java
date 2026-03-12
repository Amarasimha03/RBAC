package com.example.Rbac.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.*;
import org.springframework.web.bind.annotation.*;
import com.example.Rbac.model.*;
import com.example.Rbac.repository.*;

@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    DataRepository dataRepo;

    @Autowired
    RequestRepository requestRepo;

    @GetMapping("/data")
    public List<DataRecord> getData() {
        return dataRepo.findAll();
    }

    @PostMapping("/request-update")
    public ChangeRequest requestUpdate(@RequestBody ChangeRequest req) {
        req.setStatus("PENDING");
        return requestRepo.save(req);
    }
}