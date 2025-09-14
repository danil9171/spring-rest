package com.example.bootstrap.entity.dto;

import lombok.Data;
import java.util.Set;

@Data
public class UserResponseDto {
    private int id;
    private String name;
    private String surname;
    private int age;
    private String email;
    private Set<String> roles; // имена ролей
}