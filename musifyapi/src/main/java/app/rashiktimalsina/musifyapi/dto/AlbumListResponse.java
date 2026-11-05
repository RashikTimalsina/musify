package app.rashiktimalsina.musifyapi.dto;

import app.rashiktimalsina.musifyapi.document.Album;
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
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AlbumListResponse {

    private boolean success;

    private List<Album> albums;





}
