/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package migranservidor;

/**
 *
 * @author Usuario
 */
public class Corredor {
    private String dni;
    private String correo;

    public Corredor(String dni, String correo) {
        this.dni = dni;
        this.correo = correo;
    }

    public Corredor() {
    }

    public String getDni() {
        return dni;
    }

    public void setDni(String dni) {
        this.dni = dni;
    }

    public String getCorreo() {
        return correo;
    }

    public void setCorreo(String correo) {
        this.correo = correo;
    }

    
    
    
    
    
    @Override
    public String toString() {
        return "Corredor{" + "dni=" + dni + ", correo=" + correo + '}';
    }
    
    
    
    
    
}
