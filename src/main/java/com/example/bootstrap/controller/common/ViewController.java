package com.example.bootstrap.controller.common;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ViewController {

    @GetMapping("/admin")
    public String adminPage() {
        return "admin-page"; // возвращает admin.html из templates
    }

    @GetMapping("/user")
    public String userPage() {
        return "user-page"; // возвращает user.html из templates
    }
}
