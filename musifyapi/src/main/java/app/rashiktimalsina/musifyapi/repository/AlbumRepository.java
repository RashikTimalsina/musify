package app.rashiktimalsina.musifyapi.repository;

import app.rashiktimalsina.musifyapi.document.Album;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

/**
 * @author RashikTimalsina
 * @created 19/04/2026
 */
public interface AlbumRepository extends MongoRepository<Album, String> {

}
