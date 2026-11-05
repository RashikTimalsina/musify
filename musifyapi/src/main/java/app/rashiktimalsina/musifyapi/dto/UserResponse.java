package app.rashiktimalsina.musifyapi.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * @author RashikTimalsina
 * @created 20/04/2026
 */

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UserResponse {

    private String id;

    private String email;

    private Role role;

    public  enum Role{
        USER,ADMIN
    }


}
