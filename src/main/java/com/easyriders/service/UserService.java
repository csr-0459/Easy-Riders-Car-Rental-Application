package com.easyriders.service;

import com.easyriders.dto.UserRegistrationDto;
import com.easyriders.entity.Role;
import com.easyriders.entity.User;
import com.easyriders.exception.BusinessException;
import com.easyriders.exception.ResourceNotFoundException;
import com.easyriders.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public User registerCustomer(UserRegistrationDto dto) {
        String normalizedEmail = dto.getEmail().trim().toLowerCase();

        if (!dto.getPassword().equals(dto.getConfirmPassword())) {
            throw new BusinessException("Passwords do not match.");
        }
        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new BusinessException("An account with email " + normalizedEmail + " already exists.");
        }

        User user = new User(
                dto.getFullName().trim(),
                normalizedEmail,
                passwordEncoder.encode(dto.getPassword()),
                dto.getPhone().trim(),
                dto.getLicenseNumber().trim().toUpperCase(),
                Role.USER
        );
        return userRepository.save(user);
    }

    @Transactional(readOnly = true)
    public User findByEmail(String email) {
        return userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + email));
    }

    @Transactional(readOnly = true)
    public List<User> findAllCustomers() {
        return userRepository.findByRoleOrderByCreatedAtDesc(Role.USER);
    }

    @Transactional(readOnly = true)
    public long countCustomers() {
        return userRepository.countByRole(Role.USER);
    }
}
