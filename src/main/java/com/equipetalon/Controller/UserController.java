package com.equipetalon.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

import com.equipetalon.Entity.User;
import com.equipetalon.Service.UserService;
import com.equipetalon.model.LoginRequest;

@RestController
@RequestMapping("/user")
public class UserController {
    @Autowired
    private UserService userService;

    // public EquipementController(EquipementService equipementService) {
    // this.equipementService = equipementService;
    // }

    @GetMapping("/all")
    public List<User> getAllEquipements() {
        return userService.findAllUsers();
    }

    @GetMapping("/find/{id}")
    public User getEquipementById(@PathVariable("id") int id) {
        return userService.findUserById(id);
    }

    @PostMapping("/add")
    public void add(@RequestBody User e1) {
        userService.addUser(e1);
    }

    @PutMapping("/update/{id}")
    public void edit(@RequestBody User e1, @PathVariable("id") int id) {
        userService.updateUserById(e1, id);
    }

    @DeleteMapping("/delete/{id}")
    public void deleteUser(@PathVariable("id") int id) {
        userService.deleteUser(id);
    }

    @PostMapping("/upload/image")
    public String uploadImage(@RequestParam("file") MultipartFile file) throws IOException {
        // Implémentez la logique pour enregistrer l'image ici
        // Vous pouvez utiliser un service pour gérer l'enregistrement de l'image
        // Retournez l'URL ou le chemin de l'image enregistrée
        return userService.saveImage(file);
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {
        System.out.println("email:" + loginRequest.getEmail());
        System.out.println("motdepasse:" + loginRequest.getMotdepasse());
        User user = userService.findByEmail(loginRequest.getEmail());
        System.out.println(user);
        boolean test = userService.isValidPassword(user, loginRequest.getMotdepasse());
        System.out.println("vrai?::" + test);
        if (user == null || !userService.isValidPassword(user, loginRequest.getMotdepasse())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(Map.of("error", "Email or password incorrect"));
        }

        // Return JSON response for successful login
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_JSON)
                .body(Map.of("message", "Login successful"));
    }

    @GetMapping("/get/{email}")
    public User getUserConnected(@PathVariable String email) {
        return userService.findByEmail(email);
    }
}
