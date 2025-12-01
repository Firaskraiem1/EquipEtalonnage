package com.equipetalon.Controller;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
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

import com.equipetalon.Entity.Prestataire;
import com.equipetalon.Service.PrestataireService;

@RestController
@RequestMapping("/prestataire")
public class PrestataireController {
    @Autowired
    private PrestataireService prestataireService;

    @PostMapping("/save-prestataire")
    public void savePrestataire(@RequestBody Prestataire p) {
        prestataireService.savePrestataire(p);
    }

    @GetMapping("/all")
    public List<Prestataire> getAllPrestataires() {
        return prestataireService.findAllPrestataires();
    }

    @GetMapping("/all/designation")
    public List<String> getAllDesignations() {
        return prestataireService.getAllDesignations();
    }

    @PutMapping("/update/{id}")
    public void edit(@RequestBody Prestataire e1, @PathVariable("id") int id) {
        prestataireService.updatePrestataireById(e1, id);
    }

    @DeleteMapping("/delete/{id}")
    public void deletePrestataire(@PathVariable("id") int id) {
        prestataireService.deletePrestataire(id);
    }

    @PostMapping("/upload/certificat")
    public String uploadImage(@RequestParam("file") MultipartFile file) throws IOException {

        return prestataireService.saveImage(file);
    }
    @GetMapping("/etalonnés/get")
    public List<String> getListOfEquipementsEtalonnées() {
        return prestataireService.getListOfEquipementsEtalonnées();
    }
}
