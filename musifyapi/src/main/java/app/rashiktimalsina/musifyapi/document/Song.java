package app.rashiktimalsina.musifyapi.document;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

/**
 * @author RashikTimalsina
 * @created 19/04/2026
 */

@Document(collection = "songs")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Song {

    @Id
    @JsonProperty("_id")
    private String id;

    private String name;

    private String description;

    private String albumName;

    private String image;

    private String file;

    private String duration;

}
