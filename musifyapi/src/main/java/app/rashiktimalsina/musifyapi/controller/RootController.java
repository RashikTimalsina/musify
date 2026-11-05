package app.rashiktimalsina.musifyapi.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * @author RashikTimalsina
 * @created 19/04/2026
 */

@RestController
@RequestMapping("/api/health")
@RequiredArgsConstructor
public class RootController {

    @GetMapping
    public String healthCheck(){
        return "Musify API is up and running!";
    }

}
