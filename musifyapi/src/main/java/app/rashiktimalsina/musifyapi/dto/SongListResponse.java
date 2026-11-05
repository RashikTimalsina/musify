package app.rashiktimalsina.musifyapi.dto;

import app.rashiktimalsina.musifyapi.document.Song;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * @author RashikTimalsina
 * @created 19/04/2026
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SongListResponse {

    private Boolean success;

    private List<Song> songs;


}
