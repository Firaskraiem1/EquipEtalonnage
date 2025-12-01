package com.equipetalon.Entity;
import java.io.Serializable;
import java.util.Date;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "Prestataire")
public class Prestataire implements Serializable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column
    private int Id;
    @Column
    private String Designation;
    @Column
    private String Prestataire;
    @Column
    private String ContactPrestataire;
    @Column
    private String LieuEtalonnage;
    @Temporal(TemporalType.DATE)
    @Column
    private Date DateEtalonnage;
    @Temporal(TemporalType.DATE)
    @Column
    private Date DateFuturEtalonnage;
    @Column
    private String CertificatEtalonnage;
}

