package com.example.bootstrap.entity.dto;

import lombok.Data;
import java.util.Set;

@Data
public class UserDto {
    private int id;
    private String name;
    private String surname;
    private int age;
    private String email;
    private String password;
    private Set<Integer> roleIds; // id ролей
}