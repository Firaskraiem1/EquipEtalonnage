package com.equipetalon.Controller;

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
import java.util.List;
import com.equipetalon.Entity.Equipement;
import com.equipetalon.Service.EquipementService;

@RestController
@RequestMapping("/equipement")
public class EquipementController {
    @Autowired
    private EquipementService equipementService;

    // public EquipementController(EquipementService equipementService) {
    // this.equipementService = equipementService;
    // }

    @GetMapping("/all")
    public List<Equipement> getAllEquipements() {
        return equipementService.findAllEquipements();
    }

    @GetMapping("/find/{id}")
    public Equipement getEquipementById(@PathVariable("id") int id) {
        return equipementService.findEquipementById(id);
    }

    @PostMapping("/add")
    public void add(@RequestBody Equipement e1) {
        equipementService.addEquipement(e1);
    }

    @PutMapping("/update/{id}")
    public void edit(@RequestBody Equipement e1, @PathVariable("id") int id) {
        equipementService.updateEquipementById(e1, id);
    }

    // @RequestMapping("/update")
    // public void edit(Equipement e1) {
    // equipementService.updateEquipement(e1);
    // }

    @DeleteMapping("/delete/{id}")
    public void deleteEquipement(@PathVariable("id") int id) {
        equipementService.deleteEquipement(id);
    }

    // ----------------Dashboard-------------

    @GetMapping("/numberOfEquipments")
    public Integer getTotalNumberOfEquipements() {
        return equipementService.getTotalNumberOfEquipements();
    }

    @GetMapping("/numberOfdesignation")
    public Integer getTotalNumberOfdesignation(@RequestParam("designation") String designation) {
        return equipementService.getTotalNumberOfdesignation(designation);
    }

    @GetMapping("/emplacements")
    public List<String> getListOfEmplacements() {
        return equipementService.getListOfEmplacements();
    }

    @GetMapping("/emplacement/get")
    public Integer getTotalNumberIn(@RequestParam("emplacement") String emplacement) {
        return equipementService.getTotalNumberIn(emplacement);
    }

}
