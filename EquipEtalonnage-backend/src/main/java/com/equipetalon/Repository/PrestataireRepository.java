package com.equipetalon.Repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import com.equipetalon.Entity.Prestataire;

@Repository
public interface PrestataireRepository extends JpaRepository<Prestataire, Integer> {

    @Transactional
    @Modifying
    @Query("UPDATE Prestataire p SET " +
            "p.Designation = :#{#p1.Designation}, " +
            "p.Prestataire = :#{#p1.Prestataire}, " +
            "p.ContactPrestataire = :#{#p1.ContactPrestataire}, " +
            "p.LieuEtalonnage = :#{#p1.LieuEtalonnage}, " +
            "p.DateEtalonnage = :#{#p1.DateEtalonnage}, " +
            "p.DateFuturEtalonnage = :#{#p1.DateFuturEtalonnage}, " +
            "p.CertificatEtalonnage = :#{#p1.CertificatEtalonnage} " +
            "WHERE p.Id = :id")
    void updatePrestataireById(@Param("p1") Prestataire p1, @Param("id") int id);

    @Query("SELECT p.Designation FROM Prestataire p")
    List<String> getListOfEquipementsEtalonnées();
}