package app.rashiktimalsina.musifyapi.controller;

import app.rashiktimalsina.musifyapi.document.User;
import app.rashiktimalsina.musifyapi.dto.AuthRequest;
import app.rashiktimalsina.musifyapi.dto.AuthResponse;
import app.rashiktimalsina.musifyapi.dto.RegisterRequest;
import app.rashiktimalsina.musifyapi.dto.UserResponse;
import app.rashiktimalsina.musifyapi.service.UserService;
import app.rashiktimalsina.musifyapi.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * @author RashikTimalsina
 * @created 20/04/2026
 */

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController  {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;
    private final JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest authRequest){
            try{
                //Authenticate the user
                authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(authRequest.getEmail(),authRequest.getPassword()));

                //Load user details
                UserDetails userDetails=userDetailsService.loadUserByUsername(authRequest.getEmail());
                User existingUser=userService.findByEmail(authRequest.getEmail());

                //Generate JWT token
                String token=jwtUtil.generateToken(userDetails, existingUser.getRole().name());


                return ResponseEntity.ok(new AuthResponse(token, authRequest.getEmail(),existingUser.getRole().name()));
            }
            catch(BadCredentialsException e){
                return ResponseEntity.badRequest().body("Invalid Credentials. Please try again");
            }
            catch(Exception e){
                    return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
            }

    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest registerRequest){
        try{
                UserResponse userResponse=userService.registerUser(registerRequest);
                return  ResponseEntity.ok(userResponse);
        }
        catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
        catch (Exception e){
            return ResponseEntity.internalServerError().body(e.getMessage());
        }
    }

}
