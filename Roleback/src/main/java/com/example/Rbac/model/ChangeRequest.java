package com.example.Rbac.model;

import jakarta.persistence.*;

@Entity
public class ChangeRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long recordId;
    private String newName;
    private String newValue;
    private String newSource;
    private String status;

    public Long getId(){ return id; }

    public Long getRecordId(){ return recordId; }
    public void setRecordId(Long recordId){ this.recordId = recordId; }

    public String getNewName(){ return newName; }
    public void setNewName(String newName){ this.newName = newName; }

    public String getNewValue(){ return newValue; }
    public void setNewValue(String newValue){ this.newValue = newValue; }

    public String getNewSource(){ return newSource; }
    public void setNewSource(String newSource){ this.newSource = newSource; }

    public String getStatus(){ return status; }
    public void setStatus(String status){ this.status = status; }
}