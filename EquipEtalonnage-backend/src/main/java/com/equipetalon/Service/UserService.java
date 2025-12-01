package com.equipetalon.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.equipetalon.Entity.User;
import com.equipetalon.Repository.UserRepository;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import java.util.List;
import java.util.UUID;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    // public EquipementService(EquipementRepository equipementRepository) {
    // this.equipementRepository = equipementRepository;
    // }
    User userConnected;

    public List<User> findAllUsers() {
        return userRepository.findAll();
    }

    public User findUserById(int id) {
        return userRepository.findUserById(id);
    }

    public void addUser(User equipement) {
        userRepository.save(equipement);
    }

    public void updateUserById(User user, int id) {
        userRepository.updateUserById(user, id);
    }

    public void deleteUser(int id) {
        userRepository.deleteById(id);
    }

    @Value("${upload.path}")
    private String uploadPath;

    public String saveImage(MultipartFile file) throws IOException {
        Path uploadDir = Paths.get(uploadPath);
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

    public User findByEmail(String email) {
        return userRepository.findUserByEmail(email);
    }

    public boolean isValidPassword(User user, String motdepasse) {
        userConnected = findByEmail(user.getEmail());
        if (userConnected.getMotdepasse().toString().equals(motdepasse)) {
            return true;
        }
        return false;
    }
}
