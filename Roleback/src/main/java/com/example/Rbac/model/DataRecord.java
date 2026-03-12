package com.example.Rbac.model;

import jakarta.persistence.*;

@Entity
public class DataRecord {

    public DataRecord() {}

    public DataRecord(String name, String value, String source) {
        this.name = name;
        this.value = value;
        this.source = source;
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String value;
    private String source;

    public Long getId(){ return id; }

    public String getName(){ return name; }
    public void setName(String name){ this.name = name; }

    public String getValue(){ return value; }
    public void setValue(String value){ this.value = value; }

    public String getSource(){ return source; }
    public void setSource(String source){ this.source = source; }
}