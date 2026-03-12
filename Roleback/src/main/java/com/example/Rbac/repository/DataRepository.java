package com.example.Rbac.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.Rbac.model.DataRecord;

public interface DataRepository extends JpaRepository<DataRecord,Long>{
}