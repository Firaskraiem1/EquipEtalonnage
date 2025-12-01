package com.equipetalon.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.equipetalon.Entity.Equipement;
import com.equipetalon.Repository.EquipementRepository;

@Service
public class EquipementService {
    @Autowired
    private EquipementRepository equipementRepository;

    // public EquipementService(EquipementRepository equipementRepository) {
    // this.equipementRepository = equipementRepository;
    // }

    public List<Equipement> findAllEquipements() {
        return equipementRepository.findAll();
    }

    public Equipement findEquipementById(int id) {
        return equipementRepository.findEquipementById(id);
    }

    public void addEquipement(Equipement equipement) {
        equipementRepository.save(equipement);
    }

    public void updateEquipementById(Equipement equipement, int id) {
        equipementRepository.updateEquipementById(equipement, id);
    }

    public void deleteEquipement(int id) {
        equipementRepository.deleteById(id);
    }

    public Integer getTotalNumberOfEquipements() {
        return equipementRepository.getTotalNumberOfEquipements();
    }

    public Integer getTotalNumberOfdesignation(String designation) {
        return equipementRepository.getTotalNumberOfdesignation(designation);
    }

    public List<String> getListOfEmplacements() {
        return equipementRepository.getListOfEmplacements();
    }

    public Integer getTotalNumberIn(String emplacement) {
        return equipementRepository.getTotalNumberIn(emplacement);

    }

}
