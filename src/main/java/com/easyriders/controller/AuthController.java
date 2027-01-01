package com.easyriders.controller;

import com.easyriders.dto.UserRegistrationDto;
import com.easyriders.exception.BusinessException;
import com.easyriders.service.UserService;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/login")
    public String userLogin() {
        return "auth/login";
    }

    @GetMapping("/admin/login")
    public String adminLogin() {
        return "auth/admin-login";
    }

    @GetMapping("/register")
    public String showRegistrationForm(Model model) {
        if (!model.containsAttribute("registration")) {
            model.addAttribute("registration", new UserRegistrationDto());
        }
        return "auth/register";
    }

    @PostMapping("/register")
    public String registerUser(
            @Valid @ModelAttribute("registration") UserRegistrationDto registration,
            BindingResult bindingResult,
            Model model,
            RedirectAttributes redirectAttributes) {

        if (!registration.getPassword().equals(registration.getConfirmPassword())) {
            bindingResult.rejectValue("confirmPassword", "error.confirmPassword", "Passwords do not match");
        }

        if (bindingResult.hasErrors()) {
            return "auth/register";
        }

        try {
            userService.registerCustomer(registration);
            redirectAttributes.addFlashAttribute("successMessage",
                    "Account created successfully! Please sign in to start booking with Easy Riders.");
            return "redirect:/login";
        } catch (BusinessException ex) {
            model.addAttribute("errorMessage", ex.getMessage());
            return "auth/register";
        }
    }
}
