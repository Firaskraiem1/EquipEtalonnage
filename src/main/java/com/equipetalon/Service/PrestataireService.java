package com.equipetalon.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;
import com.equipetalon.Entity.Prestataire;
import com.equipetalon.Repository.EquipementRepository;
import com.equipetalon.Repository.PrestataireRepository;

@Service
public class PrestataireService {
    @Autowired
    private PrestataireRepository prestataireRepository;
    @Autowired
    private EquipementRepository equipementRepository;

    public void savePrestataire(Prestataire prestataire) {

        prestataireRepository.save(prestataire);
    }

    public List<Prestataire> findAllPrestataires() {
        return prestataireRepository.findAll();
    }

    public List<String> getAllDesignations() {
        return equipementRepository.getAllDesignations();
    }

    public void updatePrestataireById(Prestataire prestataire, int id) {
        prestataireRepository.updatePrestataireById(prestataire, id);
    }

    @Value("${uploadCertif.path}")
    private String uploadCertifPath;

    public String saveImage(MultipartFile file) throws IOException {
        Path uploadDir = Paths.get(uploadCertifPath);
        if (!Files.exists(uploadDir)) {
            Files.createDirectories(uploadDir);
        }

        // Générez un nom unique pour le fichier
        String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();

        // Copiez le fichier dans le dossier d'upload
        Path filePath = uploadDir.resolve(fileName);
        Files.copy(file.getInputStream(), filePath);
        System.out.println(filePath);
        // Retournez le chemin relatif de l'image enregistrée
        return fileName.toString();

    }

    public void deletePrestataire(int id) {
        prestataireRepository.deleteById(id);
    }

    public List<String> getListOfEquipementsEtalonnées() {
        return prestataireRepository.getListOfEquipementsEtalonnées();
    }

}
