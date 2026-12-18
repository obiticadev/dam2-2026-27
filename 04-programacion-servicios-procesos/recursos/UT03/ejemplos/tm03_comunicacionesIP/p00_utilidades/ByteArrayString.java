package p00_utilidades;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;

public class ByteArrayString {

    static public String byteArray_to_String(byte[] inBytes)
            throws IOException, ClassNotFoundException {
        
        ByteArrayInputStream bais;
        bais = new ByteArrayInputStream(inBytes);
        
        ObjectInputStream ois;
        ois = new ObjectInputStream(bais);
        
        String dato_string = ois.readObject().toString();
        ois.close();
        
        return dato_string;
    }

    
    static public byte[] string_to_byteArray(String inString)
            throws IOException {
        
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        
        try (ObjectOutputStream oos = new ObjectOutputStream(baos)) {
            oos.writeObject(inString);
        }
        
        byte[] dato_byteArray = baos.toByteArray();
        
        return dato_byteArray;

    }

}
