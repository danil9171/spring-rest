package com.example.bootstrap.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.springframework.security.core.GrantedAuthority;

import java.util.Objects;

@Entity
@Table(name = "roles")
@Data
public class Role implements GrantedAuthority {

    //region Fields
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "name", nullable = false, length = 20, unique = true)
    private String name;
    //endregion

    @Override
    public String toString() {
        return name;
    }

    //region GrantedAuthority methods
    @Override
    public String getAuthority() {
        return name;
    }
    //endregion
}
