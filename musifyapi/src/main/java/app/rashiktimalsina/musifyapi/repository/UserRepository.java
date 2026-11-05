package app.rashiktimalsina.musifyapi.repository;

import app.rashiktimalsina.musifyapi.document.User;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

/**
 * @author RashikTimalsina
 * @created 20/04/2026
 */
public interface UserRepository extends MongoRepository<User,String> {

    Optional<User> findByEmail(String email);
    Boolean existsByEmail(String email);
}
