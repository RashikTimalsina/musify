package app.rashiktimalsina.musifyapi.service;

import app.rashiktimalsina.musifyapi.document.Album;
import app.rashiktimalsina.musifyapi.document.Song;
import app.rashiktimalsina.musifyapi.dto.SongListResponse;
import app.rashiktimalsina.musifyapi.dto.SongRequest;
import app.rashiktimalsina.musifyapi.repository.SongRepository;
import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Map;

/**
 * @author RashikTimalsina
 * @created 19/04/2026
 */

@Service
@RequiredArgsConstructor
public class SongService {

    private final SongRepository songRepository;
    private final Cloudinary cloudinary;

    public Song addSong(SongRequest songRequest) throws Exception {
        Map<String, Object> audioUploadResult = cloudinary.uploader().upload(songRequest.getAudioFile().getBytes(), ObjectUtils.asMap("resource_type", "video"));
        Map<String, Object> imageUploadResult = cloudinary.uploader().upload(songRequest.getImageFile().getBytes(), ObjectUtils.asMap("resource_type", "image"));
         Double durationSeconds=(Double)audioUploadResult.get("duration");
         String duration= formatDuration(durationSeconds);
        Song newSong=Song.builder().name(songRequest.getName())
                .description(songRequest.getDescription())
                .albumName(songRequest.getAlbum())
                .file(audioUploadResult.get("secure_url").toString())
                .image(imageUploadResult.get("secure_url").toString())
                .duration(duration)
                .build();

        return songRepository.save(newSong);
    }

    private String formatDuration(Double durationSeconds) {
        if(durationSeconds==null){
            return "0:00";
    }
    int minutes=(int)(durationSeconds/60);
        int seconds=(int)(durationSeconds%60);
        return String.format("%d:%02d", minutes, seconds);
    }

    public SongListResponse getAllSongs(){
        return new SongListResponse(true,songRepository.findAll());

    }

    public Boolean removeSong(String id){
        Song exisitingSong=songRepository.findById(id).orElseThrow(()-> new RuntimeException("Song not found"));
        songRepository.delete(exisitingSong);
        return true;
    }



}
