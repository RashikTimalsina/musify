package app.rashiktimalsina.musifyapi.service;

import app.rashiktimalsina.musifyapi.document.User;
import app.rashiktimalsina.musifyapi.dto.RegisterRequest;
import app.rashiktimalsina.musifyapi.dto.UserResponse;
import app.rashiktimalsina.musifyapi.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/**
 * @author RashikTimalsina
 * @created 20/04/2026
 */

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserResponse registerUser(RegisterRequest registerRequest){
        //check if emaill already exists
        if(userRepository.existsByEmail(registerRequest.getEmail())){
            throw new RuntimeException("Email already exists");
        }
        else{
            User newUser=User.builder()
                    .email(registerRequest.getEmail())
                    .password(passwordEncoder.encode(registerRequest.getPassword()))
                    .role(User.Role.USER)
                    .build();


            userRepository.save(newUser);
            return UserResponse.builder()
                    .id(newUser.getId())
                    .email(registerRequest.getEmail())
                    .role(UserResponse.Role.USER)
                    .build();

        }
    }


    public User findByEmail(String email){
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
    }

}
