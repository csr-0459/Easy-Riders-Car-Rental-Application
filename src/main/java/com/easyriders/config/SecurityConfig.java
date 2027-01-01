package com.easyriders.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.AuthenticationFailureHandler;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.security.web.savedrequest.HttpSessionRequestCache;
import org.springframework.security.web.savedrequest.SavedRequest;
import java.io.IOException;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(
                    "/",
                    "/cars",
                    "/cars/{id:\\d+}",
                    "/login",
                    "/admin/login",
                    "/register",
                    "/error",
                    "/error/**",
                    "/css/**",
                    "/js/**",
                    "/images/**",
                    "/favicon.ico"
                ).permitAll()
                .requestMatchers(HttpMethod.GET, "/api/cars", "/api/cars/**").permitAll()
                .requestMatchers("/admin/**", "/api/admin/**", "/h2-console/**").hasRole("ADMIN")
                .requestMatchers("/cars/*/book", "/my-bookings", "/bookings/**", "/api/bookings/**").authenticated()
                .anyRequest().authenticated()
            )
            .formLogin(form -> form
                .loginPage("/login")
                .loginProcessingUrl("/authenticate")
                .usernameParameter("email")
                .passwordParameter("password")
                .successHandler(roleBasedSuccessHandler())
                .failureHandler(portalAwareFailureHandler())
                .permitAll()
            )
            .logout(logout -> logout
                .logoutUrl("/logout")
                .logoutSuccessUrl("/?logout=true")
                .invalidateHttpSession(true)
                .deleteCookies("JSESSIONID")
                .permitAll()
            )
            .exceptionHandling(ex -> ex
                .accessDeniedHandler((request, response, accessDeniedException) -> {
                    if (request.getRequestURI().startsWith("/api/")) {
                        response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                        response.setContentType("application/json");
                        response.getWriter().write("{\"status\":403,\"message\":\"Access denied. Admin privileges required.\"}");
                    } else {
                        response.sendRedirect("/error/403");
                    }
                })
            )
            // Required so the H2 console renders in frames when accessed by an Admin during dev
            .csrf(csrf -> csrf
                .ignoringRequestMatchers("/h2-console/**")
            )
            .headers(headers -> headers
                .frameOptions(frame -> frame.sameOrigin())
            );

        return http.build();
    }

    @Bean
    public AuthenticationSuccessHandler roleBasedSuccessHandler() {
        HttpSessionRequestCache requestCache = new HttpSessionRequestCache();
        return (HttpServletRequest request, HttpServletResponse response, Authentication authentication) -> {
            boolean isAdmin = authentication.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));

            String portal = request.getParameter("portal");
            if ("admin".equalsIgnoreCase(portal) && !isAdmin) {
                request.getSession().invalidate();
                response.sendRedirect("/admin/login?notadmin=true");
                return;
            }

            if (isAdmin) {
                response.sendRedirect("/admin/dashboard");
                return;
            }

            SavedRequest savedRequest = requestCache.getRequest(request, response);
            if (savedRequest != null && !savedRequest.getRedirectUrl().contains("/admin")) {
                response.sendRedirect(savedRequest.getRedirectUrl());
            } else {
                response.sendRedirect("/cars");
            }
        };
    }

    @Bean
    public AuthenticationFailureHandler portalAwareFailureHandler() {
        return (HttpServletRequest request, HttpServletResponse response, AuthenticationException exception) -> {
            String portal = request.getParameter("portal");
            if ("admin".equalsIgnoreCase(portal)) {
                response.sendRedirect("/admin/login?error=true");
            } else {
                response.sendRedirect("/login?error=true");
            }
        };
    }
}
