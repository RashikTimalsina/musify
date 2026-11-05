package app.rashiktimalsina.musifyapi.service;

import app.rashiktimalsina.musifyapi.document.Album;
import app.rashiktimalsina.musifyapi.dto.AlbumListResponse;
import app.rashiktimalsina.musifyapi.dto.AlbumRequest;
import app.rashiktimalsina.musifyapi.repository.AlbumRepository;
import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;
import java.util.Map;


/**
 * @author RashikTimalsina
 * @created 19/04/2026
 */

@Service
@RequiredArgsConstructor
public class AlbumService {

    private final AlbumRepository albumRepository;
    private final Cloudinary cloudinary;

    public Album addAlbum(AlbumRequest albumRequest) throws Exception {
        Map<String, Object> imageUploadResult = cloudinary.uploader().upload(albumRequest.getImageFile().getBytes(), ObjectUtils.asMap("resource_type", "image"));
        Album newAlbum=Album.builder().name(albumRequest.getName())
                .description(albumRequest.getDescription())
                .bgColor(albumRequest.getBgColor())
                .imageUrl(imageUploadResult.get("secure_url").toString())
                .build();

       return albumRepository.save(newAlbum);
    }

    public AlbumListResponse getAllAlbums() {
       return new AlbumListResponse(true, albumRepository.findAll());
    }

    public Boolean removeAlbum(String id)
    {
        Album existingAlbum = albumRepository.findById(id). orElseThrow(()-> new RuntimeException("Album not found with id: "+id));
        albumRepository.delete(existingAlbum);
        return true;
    }

}
