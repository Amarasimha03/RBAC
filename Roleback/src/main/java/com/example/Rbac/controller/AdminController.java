package com.example.Rbac.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.*;
import org.springframework.web.bind.annotation.*;
import com.example.Rbac.model.*;
import com.example.Rbac.repository.*;

@RestController
@RequestMapping("/admin")
public class AdminController {

    @Autowired
    DataRepository dataRepo;

    @Autowired
    RequestRepository requestRepo;

    @GetMapping("/data")
    public List<DataRecord> getData(){
        return dataRepo.findAll();
    }

    @PostMapping("/add")
    public DataRecord add(@RequestBody DataRecord data){
        return dataRepo.save(data);
    }

    @PutMapping("/update/{id}")
    public DataRecord update(@PathVariable Long id,
                             @RequestBody DataRecord data){

        DataRecord record = dataRepo.findById(id).orElseThrow();

        record.setName(data.getName());
        record.setValue(data.getValue());
        record.setSource(data.getSource());

        return dataRepo.save(record);
    }

    @DeleteMapping("/delete/{id}")
    public String delete(@PathVariable Long id){
        dataRepo.deleteById(id);
        return "Deleted successfully";
    }

    @GetMapping("/requests")
    public List<ChangeRequest> getRequests(){
        return requestRepo.findAll();
    }

    @PostMapping("/approve/{id}")
    public String approve(@PathVariable Long id){

        ChangeRequest req = requestRepo.findById(id).orElseThrow();

        DataRecord record = dataRepo.findById(req.getRecordId()).orElseThrow();

        record.setName(req.getNewName());
        record.setValue(req.getNewValue());
        record.setSource(req.getNewSource());

        dataRepo.save(record);

        req.setStatus("APPROVED");
        requestRepo.save(req);

        return "Approved";
    }

    @PostMapping("/reject/{id}")
    public String reject(@PathVariable Long id){
        ChangeRequest req = requestRepo.findById(id).orElseThrow();
        req.setStatus("REJECTED");
        requestRepo.save(req);
        return "Rejected successfully";
    }
}
