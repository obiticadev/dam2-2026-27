package com.example.myapplication;


import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        // Referenciamos el botón definido en el layout (activity_main.xml)
        Button btnChangeActivity = findViewById(R.id.button6);

        // Configuramos el listener para el evento de clic
        btnChangeActivity.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                Intent intent = new Intent(MainActivity.this, MainActivity22.class);
                 intent.putExtra("nombre", "Soy un dato desde el activity 1");
                startActivity(intent);
            }
        });
    }
}