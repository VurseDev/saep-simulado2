from selenium.webdriver.support import expected_conditions as EC

import pytest
import validators
from selenium import webdriver
from selenium.webdriver.chrome.webdriver import WebDriver
from selenium.webdriver.common.by import By
from selenium.webdriver.ie.service import Service
from selenium.webdriver.support.wait import WebDriverWait
from webdriver_manager.chrome import ChromeDriverManager


@pytest.fixture()
def chrome():
    service = Service(ChromeDriverManager().install())
    chrome = webdriver.Chrome(service=service)
    chrome.get('http://127.0.0.1:5500/saep-simulado2/index.html')

    chrome.implicitly_wait(10)
    yield chrome 
    chrome.quit()

@pytest.mark.fixtures("chrome")
def test_displayed_itens(chrome):
    chrome.find_element(By.ID, "listaProdutos").is_displayed()
    chrome.find_element(By.ID, "retirarLista").is_displayed()
    chrome.find_element(By.ID, "historicoDiv").is_displayed()
    chrome.find_element(By.ID, "modal-bg").is_displayed()
    chrome.find_element(By.ID, "modal").is_displayed()
    chrome.find_element(By.ID, "nomeProduto").is_displayed()
    chrome.find_element(By.ID, "descProduto").is_displayed()
    chrome.find_element(By.ID, "quantidadeProduto").is_displayed()
    chrome.find_element(By.ID, "dataProduto").is_displayed()


@pytest.mark.fixtures("chrome")
def test_inserting_keys(chrome):
    button = WebDriverWait(chrome, 10).until(EC.element_to_be_clickable((By.XPATH, '/html/body/div[1]/button[1]'))).click()
    chrome.find_element(By.ID, "nomeProduto").send_keys("peca1")
    chrome.find_element(By.ID, "descProduto").send_keys("Peca funcional")
    chrome.find_element(By.ID, "quantidadeProduto").send_keys("2")
    chrome.find_element(By.ID, "dataProduto").send_keys("22-02-2022")
    
    buttonFinal = WebDriverWait(chrome, 10).until(EC.element_to_be_clickable((By.XPATH, '//*[@id="modal"]/div/button[2]'))).click()
