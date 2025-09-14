package com.example.bootstrap.service;

import com.example.bootstrap.entity.Role;
import com.example.bootstrap.entity.User;
import com.example.bootstrap.entity.dto.RoleDto;
import com.example.bootstrap.entity.dto.UserResponseDto;

import java.util.stream.Collectors;

public class UserMapper {

    public static UserResponseDto toDto(User user) {
        UserResponseDto dto = new UserResponseDto();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setSurname(user.getSurname());
        dto.setAge(user.getAge());
        dto.setEmail(user.getEmail());
        dto.setRoles(
                user.getRoles()
                        .stream()
                        .map(Role::getName)
                        .collect(Collectors.toSet())
        );
        return dto;
    }

    public static RoleDto toDto(Role role) {
        RoleDto dto = new RoleDto();
        dto.setId(role.getId());
        dto.setName(role.getName());
        return dto;
    }
}
