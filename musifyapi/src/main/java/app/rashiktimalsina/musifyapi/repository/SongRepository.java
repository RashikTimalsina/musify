package app.rashiktimalsina.musifyapi.repository;

import app.rashiktimalsina.musifyapi.document.Song;
import org.springframework.data.mongodb.repository.MongoRepository;

/**
 * @author RashikTimalsina
 * @created 19/04/2026
 */
public interface SongRepository extends MongoRepository<Song, String> {

}
