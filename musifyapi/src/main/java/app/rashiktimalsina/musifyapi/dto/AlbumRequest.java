package app.rashiktimalsina.musifyapi.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

/**
 * @author RashikTimalsina
 * @created 19/04/2026
 */
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AlbumRequest {

    private String id;

    private String name;

    private String description;

    private String bgColor;

    private MultipartFile imageFile;



}
