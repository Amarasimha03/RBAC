package com.example.Rbac.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.Rbac.model.ChangeRequest;

public interface RequestRepository extends JpaRepository<ChangeRequest,Long>{
}