package com.equipetalon.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.equipetalon.Entity.Equipement;

@Repository
public interface EquipementRepository extends JpaRepository<Equipement, Integer> {
    @Query("SELECT e FROM Equipement e where e.id = :id")
    Equipement findEquipementById(int id);

    @Query("SELECT DISTINCT e.Designation FROM Equipement e")
    List<String> getAllDesignations();

    @Query("SELECT DISTINCT e.Emplacement FROM Equipement e")
    List<String> getListOfEmplacements();

    @Transactional
    @Modifying
    @Query("UPDATE Equipement e SET " +
            "e.CodeEquipement = :#{#e1.CodeEquipement}, " +
            "e.Designation = :#{#e1.Designation}, " +
            "e.CodeMateriel = :#{#e1.CodeMateriel}, " +
            "e.Affectation = :#{#e1.Affectation}, " +
            "e.Emplacement = :#{#e1.Emplacement}, " +
            "e.EtendueMesure = :#{#e1.EtendueMesure} " +
            "WHERE e.Id = :id")
    void updateEquipementById(@Param("e1") Equipement e1, @Param("id") int id);

    @Query("SELECT count(*) FROM Equipement e")
    Integer getTotalNumberOfEquipements();

    @Query("SELECT count(*) FROM Equipement e WHERE e.Designation = :d")
    Integer getTotalNumberOfdesignation(@Param("d") String d);

    @Query("SELECT COUNT(*) FROM Equipement e WHERE e.Emplacement = :e1")
    Integer getTotalNumberIn(@Param("e1") String e1);

}
