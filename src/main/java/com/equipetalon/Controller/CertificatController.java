package com.equipetalon.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.equipetalon.Service.ImageService;

@RestController
@RequestMapping("/certificats")
public class CertificatController {
    @Autowired
    private ImageService imageService;

    @Value("${uploadCertif.path}")
    private String uploadCertifPath;

    @GetMapping("/{filename:.+}")
    public ResponseEntity<Resource> serveCertif(@PathVariable String filename) {
        return imageService.getCertificat(filename);
    }
}
