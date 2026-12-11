package com.example.fragmentos;

import androidx.lifecycle.LiveData;
import androidx.lifecycle.MutableLiveData;
import androidx.lifecycle.ViewModel;

public class FiltroViewModel extends ViewModel {
    private final MutableLiveData<String> categoriaSeleccionada = new MutableLiveData<>();//Si queremos poner un valor por defecto se pone aqui, un string

    public LiveData<String> getTexto() {
        return categoriaSeleccionada;
    }

    public void setTexto(String categoria) {
        categoriaSeleccionada.setValue(categoria);
    }
}