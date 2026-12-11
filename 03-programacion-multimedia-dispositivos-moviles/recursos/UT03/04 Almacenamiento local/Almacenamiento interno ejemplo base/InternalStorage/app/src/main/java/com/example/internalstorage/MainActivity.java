package com.example.internalstorage;

import android.content.Context;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import android.widget.TextView;

import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

public class MainActivity extends AppCompatActivity {

    private static final String PREF_NAME = "AppInternalStoragePrefs";
    private SharedPreferences sharedPreferences;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_main);
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom);
            return insets;
        });

        sharedPreferences = getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);

        Button miBoton = findViewById(R.id.button);
        TextView miTextView = findViewById(R.id.TextoGuardado);

        String cadena = sharedPreferences.getString("GUARDADO", "no existe");
        if(!cadena.equals("no existe")){
            miTextView.setText(cadena);
        }

        miBoton.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                TextView miTextView = findViewById(R.id.editTextText);
                String texto = miTextView.getText().toString();

                SharedPreferences.Editor editor = sharedPreferences.edit();
                editor.putString("GUARDADO", texto);

                editor.commit();


            }
        });
    }




    //Si quiero borrar algo
    public boolean deleteData(String key) {
        SharedPreferences.Editor editor = sharedPreferences.edit();
        editor.remove(key);
        return editor.commit();
    }
}